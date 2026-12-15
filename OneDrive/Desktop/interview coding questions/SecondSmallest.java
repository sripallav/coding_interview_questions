public class SecondSmallest {
    public static void main(String []args){
        int [] arr = {4,20,30,10,50};

        int smallest = Integer.MAX_VALUE;
        int s_smallest =Integer.MAX_VALUE;


        for(int i=0;i<arr.length;i++){
            if(arr[i] < smallest){
                s_smallest = smallest;
                smallest = arr[i];
            }

            else if(arr[i] < s_smallest && arr[i] > smallest){
                s_smallest = arr[i];
            }
        }


        System.out.print(s_smallest);






    }


    
}
