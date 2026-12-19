public class searchinrange {

    public static void main(String [] args){


        int [] nums = {14,56,88,95,22,55*2};

        int target = 110;

        int ans = search(nums,target,2,5);

        System.out.print(ans);



        
    }


    static int search(int [] arr,int target,int start,int end){

        if(arr.length == 0){

            return -1;

            
        }

        for(int i=start;i<=end;i++){

            if(arr[i] == target){

                return i;
            }
        }


        return -1;


    }


    
}
