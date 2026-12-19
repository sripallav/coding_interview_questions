public class Missingnum {
    public static void main(String [] args){
        int [] arr = {100,200,400,500};

        int first = arr[0];
        int last = arr[arr.length-1];

        int n = arr.length+1;

        int total = n*(first+last)/2;

        int sum = 0;

        for(int i=0;i<arr.length;i++){
            sum = sum + arr[i];
        }

        int missing = total - sum;

        System.out.print(missing);


    }
    
}
